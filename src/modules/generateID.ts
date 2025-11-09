import database from './data.ts';

let cachedData: any[] = [];

const loadData = async () => {
     cachedData = await database.readData();
};

loadData();

const generateID = (): string => {
     const articleLength = cachedData.length + 1;
     return articleLength.toString();
};

export default generateID;