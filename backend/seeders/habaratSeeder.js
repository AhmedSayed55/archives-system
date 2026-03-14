// seeders/habaraSeeder.js

const { 
    Habara2055type,
    Habara3005type,
    Habara3015type,
    Habara5722type,
    Habara4318type,
    Habara3320type,
    HabaraBlacktype,
    HabaraBluetype,
    HabaraYellowtype,
    HabaraRedtype,
    paper1
 } = require('../models'); // Adjust the path if needed

async function seedHabaratypeIfEmpty() {
    try {
        const count2055 = await Habara2055type.count();
        const count3005 = await Habara3005type.count();  
        const count3015 = await Habara3015type.count();  
        const count3320 = await Habara3320type.count();  
        const count4318 = await Habara4318type.count();  
        const count5722 = await Habara5722type.count();  
        const countRed = await HabaraRedtype.count();  
        const countBlue = await HabaraBluetype.count();  
        const countYellow = await HabaraYellowtype.count();  
        const countBlack = await HabaraBlacktype.count();  
        const countPaper = await paper1.count();

        if (count2055 === 0) {
            await Habara2055type.bulkCreate([
                { total: 0, geded: 0, momtaleaa: 0, fargha: 0, warsha: 0 },
            ]);
            console.log('✅ Habara2055type table seeded!');
        } else {
            console.log('ℹ️ Habara2055type table already has data, skipping seeding.');
        }

        if (count3005 === 0) {
            await Habara3005type.bulkCreate([
                { total: 0, geded: 0, momtaleaa: 0, fargha: 0, warsha: 0 },
            ]);
            console.log('✅ Habara3005type table seeded!');
        } else {
            console.log('ℹ️ Habara3005type table already has data, skipping seeding.');
        }

        if (count3015 === 0) {
            await Habara3015type.bulkCreate([
                { total: 0, geded: 0, momtaleaa: 0, fargha: 0, warsha: 0 },
            ]);
            console.log('✅ Habara3015type table seeded!');
        } else {
            console.log('ℹ️ Habara3015type table already has data, skipping seeding.');
        }

        if (count3320 === 0) {
            await Habara3320type.bulkCreate([
                { total: 0, geded: 0, momtaleaa: 0, fargha: 0, warsha: 0 },
            ]);
            console.log('✅ Habara3320type table seeded!');
        } else {
            console.log('ℹ️ Habara3320type table already has data, skipping seeding.');
        }

        if (count4318 === 0) {
            await Habara4318type.bulkCreate([
                { total: 0, geded: 0, momtaleaa: 0, fargha: 0, warsha: 0 },
            ]);
            console.log('✅ Habara4318type table seeded!');
        } else {
            console.log('ℹ️ Habara4318type table already has data, skipping seeding.');
        }

        if (count5722 === 0) {
            await Habara5722type.bulkCreate([
                { total: 0, geded: 0, momtaleaa: 0, fargha: 0, warsha: 0 },
            ]);
            console.log('✅ Habara5722type table seeded!');
        } else {
            console.log('ℹ️ Habara5722type table already has data, skipping seeding.');
        }

        if (countRed === 0) {
            await HabaraRedtype.bulkCreate([
                { total: 0, geded: 0, momtaleaa: 0, fargha: 0, warsha: 0 },
            ]);
            console.log('✅ HabaraRedtype table seeded!');
        } else {
            console.log('ℹ️ HabaraRedtype table already has data, skipping seeding.');
        }

        if (countBlack === 0) {
            await HabaraBlacktype.bulkCreate([
                { total: 0, geded: 0, momtaleaa: 0, fargha: 0, warsha: 0 },
            ]);
            console.log('✅ HabaraBlacktype table seeded!');
        } else {
            console.log('ℹ️ HabaraBlacktype table already has data, skipping seeding.');
        }

        if (countBlue === 0) {
            await HabaraBluetype.bulkCreate([
                { total: 0, geded: 0, momtaleaa: 0, fargha: 0, warsha: 0 },
            ]);
            console.log('✅ HabaraBluetype table seeded!');
        } else {
            console.log('ℹ️ HabaraBluetype table already has data, skipping seeding.');
        }

        if (countYellow === 0) {
            await HabaraYellowtype.bulkCreate([
                { total: 0, geded: 0, momtaleaa: 0, fargha: 0, warsha: 0 },
            ]);
            console.log('✅ HabaraYellowtype table seeded!');
        } else {
            console.log('ℹ️ HabaraYellowtype table already has data, skipping seeding.');
        }

        if (countPaper === 0) {
            await paper1.bulkCreate([
                { number: 0 },
            ]);
            console.log('✅ paper table seeded!');
        } else {
            console.log('ℹ️ paper table already has data, skipping seeding.');
        }

    } catch (error) {
        console.error('❌ Seeding paper failed:', error);
    }
}

module.exports = seedHabaratypeIfEmpty;
