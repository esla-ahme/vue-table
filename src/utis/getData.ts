import { faker } from '@faker-js/faker';
    
//        { id, name: 'John Doe', experience: 10, dob: '1993-01-01', isActive: true },

const getData = (numberOfRows: number): Record<string, any>[] => {
    const data = [];
    for (let i = 0; i < numberOfRows; i++) {
        data.push({
            id: 10000 + i,
            name: faker.person.fullName(),
            experience: faker.number.int({ min: 0, max: 40 }),
            dob: faker.date.birthdate({ min: 1950, max: 2000, mode: 'year' }).toISOString().split('T')[0],
            isActive: faker.datatype.boolean(),
        });
    }
    return data;
}

export default getData;