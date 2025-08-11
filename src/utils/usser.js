const users=[]

const addUser=({id,username,room})=>{
    //clean the data
    username=username.trim().toLowerCase()
    room=room.trim().toLowerCase()

    //validate the data
    if(!username||!room){
        return{
            error:'Username and room are required!'
        }
    }

    //check for existing user
    const existingUser=users.find((user)=>{
        return user.room===room && user.username===username
    })

    //validate username
    if(existingUser){
        return{
            error:'username is in use!'
        }
    }

    //store user
    const user={id,username,room}
    users.push(user)
    return{user}
}

const removeUser=(id)=>{
    const index=users.findIndex((user)=>user.id===(id))

    if(index!==-1){
        return users.splice(index,1)[0]
    }
}

const getUser=(id)=>{
    return users.find((user)=>user.id===id)
}

const getUserInRoom=(room)=>{
     room = room.trim().toLowerCase()
    return users.filter((user)=>user.room===room)
}

module.exports={
    addUser,
    removeUser,
    getUser,
    getUserInRoom
}

// addUser({
//      id:34,
//      username:'Avneet',
//      room:'Paonta Sahib'
// })
// addUser({
//      id:32,
//      username:'Avni',
//      room:'Paonta Sahib'
// })
// addUser({
//      id:33,
//      username:'Avu',
//      room:'Dehradun'
// })
// const user=getUser(33)
// console.log(user)

// const geuser=getUserInRoom('Paonta Sahib')
// console.log(geuser)




// console.log(users)

// const removedUser=removeUser(34)
// console.log(removedUser)
// console.log(users)

// const res=addUser({
//     id:'88',
//     username:'Avneet',
//     room:'Paonta Sahib'
// })
// console.log(res)