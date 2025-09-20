export async function createRecord(collection, payload) {
    let response = await fetch(`${process.env.REACT_APP_BACKEND_SERVER}/${collection}`, {
        method: "POST",
        headers: {
            "content-type": "application/json",
            "authorization": localStorage.getItem("token") ?? process.env.REACT_APP_TOKEN
        },
        body: JSON.stringify({ ...payload })
    })
    return await response.json()
}

//if payload has files
export async function createMultipartRecord(collection, payload) {
    let response = await fetch(`${process.env.REACT_APP_BACKEND_SERVER}/${collection}`, {
        method: "POST",
        headers: {
            "authorization": localStorage.getItem("token") ?? process.env.REACT_APP_TOKEN
        },
        body: payload
    })
    return await response.json()
}

export async function getRecord(collection) {
    let url = `${process.env.REACT_APP_BACKEND_SERVER}/${collection}`
    if (collection === "cart" || collection === "wishlist" || (collection === "checkout" && localStorage.getItem("role")==="Buyer"))
        url = `${process.env.REACT_APP_BACKEND_SERVER}/${collection}/user/${localStorage.getItem("userid")}`

    let response = await fetch(url, {
        method: "GET",
        headers: {
            "content-type": "application/json",
            "authorization": localStorage.getItem("token") ?? process.env.REACT_APP_TOKEN
        }
    })
    return await response.json()
}

export async function updateRecord(collection, payload) {
    let response = await fetch(`${process.env.REACT_APP_BACKEND_SERVER}/${collection}/${payload._id}`, {
        method: "PUT",
        headers: {
            "content-type": "application/json",
            "authorization": localStorage.getItem("token") ?? process.env.REACT_APP_TOKEN
        },
        body: JSON.stringify({ ...payload })
    })
    return await response.json()
}


//If record has files
export async function updateMultipartRecord(collection, payload) {
    let response = await fetch(`${process.env.REACT_APP_BACKEND_SERVER}/${collection}/${payload.get('_id')}`, {
        method: "PUT",
        headers: {
            "authorization": localStorage.getItem("token") ?? process.env.REACT_APP_TOKEN
        },
        body: payload
    })
    return await response.json()
}

export async function deleteRecord(collection, payload) {
    let response = await fetch(`${process.env.REACT_APP_BACKEND_SERVER}/${collection}/${payload._id}`, {
        method: "DELETE",
        headers: {
            "content-type": "application/json",
            "authorization": localStorage.getItem("token") ?? process.env.REACT_APP_TOKEN
        }
    })
    return await response.json()
}