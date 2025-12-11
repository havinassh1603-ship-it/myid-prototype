let users = [
    {
        id: 1,
        name: "Ali Bin Abu",
        ic: "000101-10-1111",
        age: 24,
        medical: "No allergies"
    },
    {
        id: 2,
        name: "Siti Binti Ahmad",
        ic: "990505-14-2222",
        age: 30,
        medical: "Asthma"
    }
];

module.exports = {
    getAllUsers: () => users,
    findByIC: (ic) => users.find(u => u.ic === ic)
};
