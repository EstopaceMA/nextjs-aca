param profileName string
param endpointName string
param tags object = {}
param originHostName string
param buildId string

var originUri = 'https://${originHostName}'

resource profile 'Microsoft.Cdn/profiles@2024-09-01' = {
  name: profileName
  location: 'global'
  tags: tags
  sku: {
    name: 'Standard_AzureFrontDoor'
  }
}

resource endpoint 'Microsoft.Cdn/profiles/afdEndpoints@2024-09-01' = {
  name: endpointName
  location: 'global'
  tags: tags
  parent: profile
  properties: {
    enabledState: 'Enabled'
  }
}

resource originGroup 'Microsoft.Cdn/profiles/originGroups@2024-09-01' = {
  name: 'web'
  parent: profile
  properties: {
    loadBalancingSettings: {
      sampleSize: 4
      successfulSamplesRequired: 3
    }
    sessionAffinityState: 'Disabled'
  }
}

resource origin 'Microsoft.Cdn/profiles/originGroups/origins@2024-09-01' = {
  name: 'web'
  parent: originGroup
  properties: {
    hostName: originHostName
    originHostHeader: originHostName
    httpPort: 80
    httpsPort: 443
    enforceCertificateNameCheck: true
    enabledState: 'Enabled'
    priority: 1
    weight: 1000
  }
}

resource ruleSet 'Microsoft.Cdn/profiles/ruleSets@2024-09-01' = {
  name: 'web'
  parent: profile
}

resource corsOrigin 'Microsoft.Cdn/profiles/ruleSets/rules@2024-09-01' = {
  name: 'CORSOrigin'
  parent: ruleSet
  properties: {
    order: 1
    conditions: [
      {
        name: 'RequestHeader'
        parameters: {
          operator: length(originUri) > 64 ? 'BeginsWith' : 'Equal'
          selector: 'Origin'
          negateCondition: false
          matchValues: [
            length(originUri) > 64 ? take(originUri, 64) : originUri
          ]
          transforms: []
          typeName: 'DeliveryRuleRequestHeaderConditionParameters'
        }
      }
    ]
    actions: [
      {
        name: 'ModifyResponseHeader'
        parameters: {
          headerAction: 'Overwrite'
          headerName: 'Access-Control-Allow-Origin'
          value: originUri
          typeName: 'DeliveryRuleHeaderActionParameters'
        }
      }
    ]
  }
}

resource corsNext 'Microsoft.Cdn/profiles/ruleSets/rules@2024-09-01' = {
  name: 'CORSNext'
  parent: ruleSet
  properties: {
    order: 2
    conditions: [
      {
        name: 'UrlPath'
        parameters: {
          operator: 'BeginsWith'
          negateCondition: false
          matchValues: [
            '_next/'
          ]
          transforms: []
          typeName: 'DeliveryRuleUrlPathMatchConditionParameters'
        }
      }
    ]
    actions: [
      {
        name: 'ModifyResponseHeader'
        parameters: {
          headerAction: 'Overwrite'
          headerName: 'Access-Control-Allow-Origin'
          value: originUri
          typeName: 'DeliveryRuleHeaderActionParameters'
        }
      }
    ]
  }
}

resource noCompressAtOrigin 'Microsoft.Cdn/profiles/ruleSets/rules@2024-09-01' = {
  name: 'NoCompressAtOrigin'
  parent: ruleSet
  properties: {
    order: 3
    conditions: [
      {
        name: 'UrlPath'
        parameters: {
          operator: 'BeginsWith'
          negateCondition: false
          matchValues: [
            '_next/'
            '${buildId}/'
          ]
          transforms: []
          typeName: 'DeliveryRuleUrlPathMatchConditionParameters'
        }
      }
    ]
    actions: [
      {
        name: 'ModifyRequestHeader'
        parameters: {
          headerAction: 'Delete'
          headerName: 'Accept-Encoding'
          typeName: 'DeliveryRuleHeaderActionParameters'
        }
      }
    ]
  }
}

resource route 'Microsoft.Cdn/profiles/afdEndpoints/routes@2024-09-01' = {
  name: 'web'
  parent: endpoint
  properties: {
    enabledState: 'Enabled'
    originGroup: {
      id: originGroup.id
    }
    ruleSets: [
      {
        id: ruleSet.id
      }
    ]
    patternsToMatch: [
      '/*'
    ]
    supportedProtocols: [
      'Http'
      'Https'
    ]
    forwardingProtocol: 'MatchRequest'
    httpsRedirect: 'Disabled'
    linkToDefaultDomain: 'Enabled'
    cacheConfiguration: {
      queryStringCachingBehavior: 'UseQueryString'
      compressionSettings: {
        isCompressionEnabled: true
        contentTypesToCompress: [
          'application/javascript'
          'application/json'
          'font/woff2'
          'image/svg+xml'
          'text/css'
          'text/html'
          'text/javascript'
          'text/js'
          'text/plain'
          'text/xml'
        ]
      }
    }
  }
  dependsOn: [
    origin
    corsOrigin
    corsNext
    noCompressAtOrigin
  ]
}

output endpointHostName string = endpoint.properties.hostName
output endpointUri string = 'https://${endpoint.properties.hostName}'
