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

// const {id} = data
// console.log(id)
// const {meta:{author: penulis}} = data
// console.log(penulis)
// const{meta:{tags: [javascript]}} = data
// console.log(javascript)

const {id, meta:{author: penulis, tags: [javascript]}} = data
console.log(id)
console.log(penulis)
console.log(javascript)

