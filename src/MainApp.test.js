import { render, screen } from '@testing-library/react'
import MainApp from './MainApp'
import { useTdlib } from './Tdlib'

jest.mock('./Tdlib', () => ({
  useTdlib: jest.fn()
}))

jest.mock('./ChatSelection', () => () => <div>Chat selection view</div>)
jest.mock('./EmptyChat', () => () => <div>Empty chat view</div>)
jest.mock('./Slideshow', () => () => <div>Slideshow view</div>)

describe('MainApp', () => {
  beforeEach(() => {
    jest.clearAllMocks()
  })

  it('asks the user to select a chat when no chat is active', () => {
    useTdlib.mockReturnValue({
      chatId: null,
      history: []
    })

    render(<MainApp />)

    expect(screen.getByText('Chat selection view')).toBeInTheDocument()
  })

  it('renders the empty chat state when history has no photos or videos', () => {
    useTdlib.mockReturnValue({
      chatId: 42,
      history: [
        {
          id: 1,
          content: {
            '@type': 'messageText'
          }
        }
      ]
    })

    render(<MainApp />)

    expect(screen.getByText('Empty chat view')).toBeInTheDocument()
  })

  it('renders the slideshow when media messages are available', () => {
    useTdlib.mockReturnValue({
      chatId: 42,
      history: [
        {
          id: 1,
          content: {
            '@type': 'messagePhoto'
          }
        }
      ]
    })

    render(<MainApp />)

    expect(screen.getByText('Slideshow view')).toBeInTheDocument()
  })
})
