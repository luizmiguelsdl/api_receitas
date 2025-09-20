const listBlack = new Set()

export const addListBlack = (token) => listBlack.add(token)
export const verifyListBlack = (token) => listBlack.has(token)