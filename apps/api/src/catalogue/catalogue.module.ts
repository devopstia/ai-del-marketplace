import { Module } from '@nestjs/common';
import { RecommendationsController } from '../recommendations/recommendations.controller';
import { CatalogueController } from './catalogue.controller';
import { CatalogueService } from './catalogue.service';
import { RelatedCoursesController } from './related-courses.controller';
import { RelatedCoursesService } from './related-courses.service';

@Module({ controllers: [CatalogueController, RelatedCoursesController, RecommendationsController], providers: [CatalogueService, RelatedCoursesService], exports: [RelatedCoursesService] })
export class CatalogueModule {}
