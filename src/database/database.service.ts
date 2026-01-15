import { Injectable } from '@nestjs/common';
import { DB } from 'src/classes/db/db';

@Injectable()
export class DatabaseService extends DB {

    constructor(){
        super();
    }

}
