import { render, screen } from '@testing-library/react'
import App from './App'
import { useTdlib } from './Tdlib'

jest.mock('./Tdlib', () => ({
  useTdlib: jest.fn()
}))

jest.mock('./Authentication', () => () => <div>Authentication screen</div>)
jest.mock('./MainApp', () => () => <div>Main app screen</div>)
jest.mock('./Loading', () => ({ message }) => <div>{message}</div>)

describe('App', () => {
  beforeEach(() => {
    jest.clearAllMocks()
  })

  it('renders the loading state while tdlib has not emitted an event yet', () => {
    useTdlib.mockReturnValue({
      client: null,
      event: null,
      updates: []
    })

    render(<App />)

    expect(screen.getByText('Loading the app...')).toBeInTheDocument()
  })

  it.each([
    'authorizationStateWaitEncryptionKey',
    'authorizationStateWaitOtherDeviceConfirmation',
    'authorizationStateWaitPhoneNumber',
    'updateAuthorizationState',
    'authorizationStateClosed'
  ])('renders the authentication flow for %s', state => {
    useTdlib.mockReturnValue({
      client: {},
      updates: [],
      event: {
        authorization_state: {
          '@type': state
        }
      }
    })

    render(<App />)

    expect(screen.getByText('Authentication screen')).toBeInTheDocument()
  })

  it('renders the main app when authorization is ready', () => {
    useTdlib.mockReturnValue({
      client: {},
      updates: [],
      event: {
        authorization_state: {
          '@type': 'authorizationStateReady'
        }
      }
    })

    render(<App />)

    expect(screen.getByText('Main app screen')).toBeInTheDocument()
  })
})
