import {faker} from "@faker-js/faker";

export class randomdatagenerator{

    static firstName():string
    {
        return faker.person.firstName();
    }
    static lastName():string
    {
        return faker.person.lastName();
    }
    static emailID():string
    {
        return faker.internet.email({
              provider: 'gmail.com',
         });
    }
    static telephone():string
    {
        return faker.phone.number({style:'international'});
    }
    static password():string
    {
        return faker.internet.password({ length: 7});
    }

}