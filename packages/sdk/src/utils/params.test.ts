import { describe, expect, it } from 'vitest'
import { setParams } from './params.js'

describe('setParams', () => {
  it('omits undefined and null query parameters', () => {
    const url = new URL('https://api.relay.link/tokens')

    setParams(url, {
      chainId: 1,
      cursor: null,
      search: undefined,
      zero: 0,
      empty: ''
    })

    expect(url.searchParams.get('chainId')).toBe('1')
    expect(url.searchParams.has('cursor')).toBe(false)
    expect(url.searchParams.has('search')).toBe(false)
    expect(url.searchParams.get('zero')).toBe('0')
    expect(url.searchParams.get('empty')).toBe('')
  })

  it('appends array values for the same key', () => {
    const url = new URL('https://api.relay.link/tokens')

    setParams(url, {
      chains: ['1', '10']
    })

    expect(url.searchParams.getAll('chains')).toEqual(['1', '10'])
  })
})
