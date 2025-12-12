import { keyToString } from '../../../utils/keys'

export const authKeys = {
  session:            ['auth', 'session']                       as const,
  currentUser:        ['auth', 'currentUser']                   as const,
  refresh:            (rt: string) => ['auth', 'refresh', rt]   as const,
  login:              ['auth', 'login']                         as const,
  registerBusiness:   ['auth', 'registerBusiness']              as const,
  forgotPassword:     ['auth', 'forgotPassword']                as const
}

export { keyToString }
