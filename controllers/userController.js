import User from "../models/userModel.js";

export const createUser = async (req, res) => {
    try{
        const user = await User.create(req.body);
        res.status(201).json(user);
    }
    catch(error){
        res.status(500).json({message: error.message});
    }
};

export const getAllUsers = async (req, res) => {
    try{
        const {search, page = 1, limit = 5, sort = "createdAt"} = req.query;
        
        let filter = {};

        if(search){
            filter.name = {$regex: search, $options: "i"}
        }
        const skip = (page - 1) * limit;

        const users = await User.find(filter).sort(sort).skip(skip).limit(parseInt(limit));

        const total = await User.countDocuments(filter);

        res.json({total, page: Number(page), pages: Math.ceil(total / limit), users}); 
    }
    catch(error){
        res.status(500).json({message: error.message});
    }
};

export const getUserById = async (req, res) => {
    try{
        const user = await User.findById(req.params.id);

        res.json(user);
    }
    catch(error){
        res.status(500).json({message: error.message});
    }
};

export const updateUser = async (req, res) => {
    const id = req.params.id;
    try{
        const user = await User.findByIdAndUpdate(id, req.body, {
        returnDocument: "after",
        runValidators: true
    });
        res.json(user);
    }
    catch(error){
        res.status(500).json({message: error.message});
    }
};


export const deleteUser = async (req, res) => {
    try{
        await User.findByIdAndDelete(req.params.id);
        res.json({message: "User Deleted"});
    }
    catch(error){
        res.status(500).json({message: error.message});
    }
};


