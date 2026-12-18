const crpt = require('bcryptjs');

const hashed = async (value) => {
    const hashed = await crpt.hash(value, 10);
    return hashed;
};

const compareHashed = async (value, hashedValue) => {
    const isMatch = await crpt.compare(value, hashedValue);
    return isMatch;
};

module.exports = {
    hashed,
    compareHashed
};
