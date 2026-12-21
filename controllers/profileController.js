const Profile = require("../models/profileModel");

const getAll = (req, res) => {
    res.status(200).json(Profile.getAllProfiles());
};

const getById = (req, res) => {
    const profile = Profile.getProfileById(Number(req.params.id));

    if (!profile) {
        return res.status(404).json({
            error: "Profile not found"
        });
    }

    res.status(200).json(profile);
};

const create = (req, res) => {
    const profile = Profile.createProfile(req.body);
    res.status(201).json(profile);
};

const update = (req, res) => {
    const profile = Profile.updateProfile(
        Number(req.params.id),
        req.body
    );

    if (!profile) {
        return res.status(404).json({
            error: "Profile not found"
        });
    }

    res.status(200).json(profile);
};

const remove = (req, res) => {
    const deleted = Profile.deleteProfile(Number(req.params.id));

    if (!deleted) {
        return res.status(404).json({
            error: "Profile not found"
        });
    }

    res.status(200).json({
        message: "Profile deleted successfully"
    });
};

module.exports = { getAll, getById, create, update, remove };