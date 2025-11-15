import database from './data.ts';

let ID:number;
let cachedData: any[] = [];

const loadData = async () => {
     cachedData = await database.readData();
};

loadData();

const generateID = () => {
     const articleLength = cachedData.length + 1;
     return articleLength;
};

ID = generateID();

const checkID =  async () => {
     const exist = await database.readDoc(ID.toString());
     if(exist){
          ID += 1;
          checkID();
     }
}

checkID();

export default ID.toString();