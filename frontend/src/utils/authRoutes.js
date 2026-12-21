const authPaths = ['/login', '/register']

export const isAuthPath = (pathname) => authPaths.includes(pathname)