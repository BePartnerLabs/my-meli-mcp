"use-server"
import { auth } from '@lib/auth'

export const signIn = async () => {
    await auth.api.signInEmail({
        body: {
            email: "jorgelsaud@test.com",
            password: "123456"
        }
    })
}

export const signUp = async () => {
    await auth.api.signUpEmail({
        body: {
            email: "jorgelsaud@test.com",
            password: "123456",
            name: "Jorge"
        }
    })
}

// export const getSession = async () => {
//     const session = await auth.api.getSession()
//     console.log(session)
//     return session
// }