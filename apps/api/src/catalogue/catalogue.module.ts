import { Module } from '@nestjs/common';
import { RecommendationsController } from '../recommendations/recommendations.controller';
import { CatalogueController } from './catalogue.controller';
import { CatalogueService } from './catalogue.service';
import { RelatedCoursesController } from './related-courses.controller';
import { RelatedCoursesService } from './related-courses.service';
import { HomeRotationController } from './home-rotation.controller';
import { HomeRotationService } from './home-rotation.service';

@Module({ controllers: [CatalogueController, RelatedCoursesController, RecommendationsController, HomeRotationController], providers: [CatalogueService, RelatedCoursesService, HomeRotationService], exports: [RelatedCoursesService] })
export class CatalogueModule {}
