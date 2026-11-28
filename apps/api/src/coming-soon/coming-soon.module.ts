import { Global, Module } from '@nestjs/common';
import { ComingSoonController } from './coming-soon.controller';
import { ComingSoonService } from './coming-soon.service';

/** Coming soon courses and the waitlist; the service is global so publishing (admin) can send the launch emails. */
@Global()
@Module({ controllers: [ComingSoonController], providers: [ComingSoonService], exports: [ComingSoonService] })
export class ComingSoonModule {}
