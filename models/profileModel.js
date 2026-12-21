let profiles = [
    {
        id: 1,
        name: "John Smith",
        email: "john@gmail.com",
        professionalTitle: "Web Developer",
        biography: "I create web applications."
    }
];

const getAllProfiles = () => profiles;

const getProfileById = (id) =>
    profiles.find(profile => profile.id === id);

const createProfile = (data) => {
    const newProfile = {
        id: profiles.length
            ? Math.max(...profiles.map(p => p.id)) + 1
            : 1,
        ...data
    };

    profiles.push(newProfile);
    return newProfile;
};

const updateProfile = (id, data) => {
    const index = profiles.findIndex(p => p.id === id);

    if (index === -1) return null;

    profiles[index] = { ...profiles[index], ...data, id };
    return profiles[index];
};

const deleteProfile = (id) => {
    const index = profiles.findIndex(p => p.id === id);

    if (index === -1) return false;

    profiles.splice(index, 1);
    return true;
};

module.exports = {
    getAllProfiles,
    getProfileById,
    createProfile,
    updateProfile,
    deleteProfile
};