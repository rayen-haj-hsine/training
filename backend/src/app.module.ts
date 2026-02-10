import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { TasksModule } from './tasks/tasks.module';
import { MongooseModule } from '@nestjs/mongoose';

@Module({
  imports: [
    TasksModule,
    MongooseModule.forRoot(
      'mongodb+srv://rayen:ZLpz9rF6RB7nmls9@cluster0.iy50qlb.mongodb.net/?appName=Cluster0'),
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule { }
