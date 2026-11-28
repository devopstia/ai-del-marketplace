import { Global, Module } from '@nestjs/common';
import { RecommendationsService } from './recommendations.service';

/**
 * The recommendation engine, shared by the catalogue (course page), learning (student dashboard, completion) and commerce
 * (purchase attribution). Its HTTP routes live in CatalogueModule (RecommendationsController), next to the related-course
 * relations they manage.
 */
@Global()
@Module({ providers: [RecommendationsService], exports: [RecommendationsService] })
export class RecommendationsModule {}
