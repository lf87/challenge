import { describe, it, expect, vi, beforeEach, type Mock } from 'vitest'
import { mount, flushPromises } from '@vue/test-utils'
import App from '../App.vue'
import TableBlock from '../components/TableBlock.vue'

// Mock the global fetch API
global.fetch = vi.fn()

describe('App', () => {
  beforeEach(() => {
    vi.resetAllMocks()
  })

  it('fetches user data and renders it in the table', async () => {
    const mockUsers = [
      { name: 'Ada Lovelace', email: 'ada@example.com' },
      { name: 'Grace Hopper', email: 'grace@example.com' }
    ]

      // Cast global.fetch to a Vitest Mock type instead of 'any'
      ; (global.fetch as Mock).mockResolvedValue({
        ok: true,
        json: async () => mockUsers
      })

    const wrapper = mount(App)

    // Wait for the onMounted fetch request to resolve and the DOM to update
    await flushPromises()

    const table = wrapper.findComponent(TableBlock)

    // Check the table actually received the data
    expect(table.exists()).toBe(true)
    expect(table.props('data')).toHaveLength(2)

    // Check the DOM rendered the mock names
    expect(wrapper.text()).toContain('Ada Lovelace')
    expect(wrapper.text()).toContain('Grace Hopper')
  })
})