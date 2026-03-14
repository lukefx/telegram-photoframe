import { getMediaMessages } from './utility'

describe('getMediaMessages', () => {
  it('returns only photo and video messages', () => {
    const history = [
      {
        id: 1,
        content: {
          '@type': 'messageText'
        }
      },
      {
        id: 2,
        content: {
          '@type': 'messagePhoto'
        }
      },
      {
        id: 3,
        content: {
          '@type': 'messageVideo'
        }
      },
      {
        id: 4,
        content: null
      }
    ]

    expect(getMediaMessages(history)).toEqual([
      history[1],
      history[2]
    ])
  })
})
