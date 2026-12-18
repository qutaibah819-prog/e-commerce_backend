

const allRole={
    user:[],
    admin:['getUser','mangeUser']
}

const allRoles=Object.keys(allRole)
const rightRole=new Map(Object.entries(allRole))

module.exports={
    allRoles,
    rightRole
}