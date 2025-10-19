let set1 = [3, 1, 7, 9]
let set2 = [2, 4, 1, 9, 3]
let sum = 0

for (let i = 0; i < set1.length; i++) {
  if (!set2.includes(set1[i])) {
    sum += set1[i]
  }
}

for (let j = 0; j < set2.length; j++) {
  if (!set1.includes(set2[j])) {
    sum += set2[j]
  }
}

console.log("Sum of distinct elements: " + sum)




function dot_product(v1, v2) {
  let ps = 0
  for (let i = 0; i < v1.length; i++) {
    ps += v1[i] * v2[i]
  }
  return ps
}

let n = 2
let vectors = [
  [[1, 2, 3], [4, -8, 4]],
  [[2, 1], [-1, 2]]
]

for (let i = 0; i < n; i++) {
  let v1 = vectors[i][0]
  let v2 = vectors[i][1]
  let ps = dot_product(v1, v2)

  if (ps == 0) {
    console.log("Vectors " + (i + 1) + " are orthogonal")
  } else {
    console.log("Vectors " + (i + 1) + " are not orthogonal")
  }
}
