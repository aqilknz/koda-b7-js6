const data = {
    id : 1,
    meta: {
        author:'Jane',
        tags: [
            'js',
            'es6',
        ]
    }
}

const {id, meta:{author: penulis, tags: [javascript]}} = data
console.log(id)
console.log(penulis)
console.log(javascript)

