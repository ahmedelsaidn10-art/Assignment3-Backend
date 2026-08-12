// =================================part2======================================= 
const express = require("express");

const fs = require("fs");

const app = express();

app.use(express.json());

let users;

try {
    const data = fs.readFileSync("./users.json", "utf8");
    users = JSON.parse(data);
} catch (err) {
    users = [];
}

app.post("/user", (req, res) => {

    const user = req.body;

    const userExist = users.find((u) => {
        return u.email === user.email;
    })

    const idExist = users.find((u) => {
        return u.id === user.id;
    })

    if (userExist) {
        return res.status(400).json({
            message: "Email already exists",
            success: false
        });
    }

    if (idExist) {
        return res.status(400).json({
            message: "ID already exists",
            success: false
        });
    }

    users.push(user);

    fs.writeFileSync(
        "./users.json",
        JSON.stringify(users)
    );

    res.status(201).json({
        message: "User Added",
        data: users
    })

})

app.patch("/user/:id", (req, res) => {

    const idupdate = req.params.id

    const foundUser = users.find((u) => {
        return u.id == idupdate;
    })

    if (!foundUser) {
        return res.status(404).json({
            message: "User ID not found"
        });
    }

    const updateData = req.body;

    if (updateData.name) {
        foundUser.name = updateData.name;
    }

    if (updateData.age) {
        foundUser.age = updateData.age;
    }

    if (updateData.email) {

        const emailExist = users.find((u) => {
            return u.email === updateData.email &&
                u.id != idupdate;
        });

        if (emailExist) {
            return res.status(400).json({
                message: "Email already exists",
                success: false
            });
        }

        foundUser.email = updateData.email;
    }

    fs.writeFileSync(
        "./users.json",
        JSON.stringify(users)
    );

    res.status(200).json({
        message: "User Updated"
    });

})

app.delete("/user/:id", (req, res) => {
    const idUserDelet = req.params.id;

    const index = users.findIndex((u) => {
        return u.id == idUserDelet;
    });

    if (index === -1) {
        return res.status(404).json({
            message: "User ID not found"
        });
    }

    users.splice(index, 1);

    fs.writeFileSync(
        "./users.json",
        JSON.stringify(users)
    );

    res.status(200).json({
        message: "User deleted"
    });
});

app.get("/user/getByName", (req, res) => {
    const userName = req.query.name

    const usersName = users.filter((u) => {

        return u.name === userName

    })

    if (usersName.length === 0) {

        return res.status(404).json({
            message: "User Name not found"
        });

    }

    res.status(200).json({
        data: usersName
    })

})

app.get("/user", (req, res) => {

    res.status(200).json({
        data: users
    })

})

app.get("/user/filter", (req, res) => {

    const Age = req.query.minAge

    const data = users.filter((u) => {
        return u.age >= Number(Age)
    })

    if (data.length === 0) {
        return res.status(404).send({
            message: "User Age not found"
        })
    }

    res.status(200).json({
        data: data
    })
})

app.get("/user/:id" , (req , res)=>{
    const id = req.params.id

    const userid = users.find((u)=>{
        return u.id === Number(id)
    })

    if(!userid){

        return res.status(404).send({
            message: "User ID not found"
        })

    }

    res.status(200).json({
        data : userid
    })
})

app.listen(3000);