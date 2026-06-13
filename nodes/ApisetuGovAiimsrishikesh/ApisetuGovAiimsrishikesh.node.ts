import { NodeConnectionTypes, type INodeType, type INodeTypeDescription } from 'n8n-workflow';
import { apIsDescription } from './resources/ap-is';

export class ApisetuGovAiimsrishikesh implements INodeType {
        description: INodeTypeDescription = {
                displayName: 'Apisetu Gov Aiimsrishikesh',
                name: 'N8nDevApisetuGovAiimsrishikesh',
                icon: { light: 'file:./apisetu-gov-aiimsrishikesh.svg', dark: 'file:./apisetu-gov-aiimsrishikesh.dark.svg' },
                group: ['input'],
                version: 1,
                subtitle: '={{\$parameter["operation"] + ": " + \$parameter["resource"]}}',
                description: 'Students can fetch 2018 AIIMS Rishikesh degree certificates to DigiLocker.',
                defaults: { name: 'Apisetu Gov Aiimsrishikesh' },
                usableAsTool: true,
                inputs: [NodeConnectionTypes.Main],
                outputs: [NodeConnectionTypes.Main],
                credentials: [
                        {
                                name: 'N8nDevApisetuGovAiimsrishikeshApi',
                                required: true,
                        },
                ],
                requestDefaults: {
                        baseURL: '={{\$credentials.url}}',
                        headers: {
                                Accept: 'application/json',
                                'Content-Type': 'application/json',
                        },
                },
                properties: [
		{
			"displayName": "Resource",
			"name": "resource",
			"type": "options",
			"noDataExpression": true,
			"options": [
				{
					"name": "AP Is",
					"value": "AP Is",
					"description": ""
				}
			],
			"default": ""
		},
		...apIsDescription
                ],
        };
}
