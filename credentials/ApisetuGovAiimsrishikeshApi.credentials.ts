import type {
        IAuthenticateGeneric,
        Icon,
        ICredentialType,
        INodeProperties,
} from 'n8n-workflow';

export class ApisetuGovAiimsrishikeshApi implements ICredentialType {
        name = 'N8nDevApisetuGovAiimsrishikeshApi';

        displayName = 'Apisetu Gov Aiimsrishikesh API';

        icon: Icon = { light: 'file:../nodes/ApisetuGovAiimsrishikesh/apisetu-gov-aiimsrishikesh.svg', dark: 'file:../nodes/ApisetuGovAiimsrishikesh/apisetu-gov-aiimsrishikesh.dark.svg' };

        documentationUrl = '';

        properties: INodeProperties[] = [
          {
                        displayName: 'Base URL',
                        name: 'url',
                        type: 'string',
                        default: 'https://apisetu.gov.in/aiimsrishikesh/v3',
                        required: true,
                        placeholder: 'https://apisetu.gov.in/aiimsrishikesh/v3',
                        description: 'The base URL of your Apisetu Gov Aiimsrishikesh API server',
                },
                {
                        displayName: 'API Key',
                        name: 'apiKey',
                        type: 'string',
                        typeOptions: { password: true },
                        default: '',
                        required: false,
                },
        
        ];

  authenticate: IAuthenticateGeneric = {
                type: 'generic',
                properties: {
                        headers: {
                                'X-APISETU-APIKEY': '={{$credentials.apiKey}}',
                        },
                },
        };


}
