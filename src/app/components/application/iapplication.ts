export interface IApplication {  

	id: number;
	name: string;
	description?: string;
    createdDate?: Date;
    authMethod: string;
    authTable: string;
    userOnly: boolean;
    groupId: string;
    artifactId: string;
    destinationPath: string;
    caching: boolean;
    emailTemplateBuilder: boolean;
    entityHistory: boolean;
    jdbcUrl: string;
    jdbcUsername: string;
    jdbcPassword: string;
    scheduler: boolean;
    creatorId: number;
    repositoryName?: string;
	gitProvider?: string;
	gitCompany?: string;
}
