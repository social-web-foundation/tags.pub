import { describe, it } from 'node:test'
import assert from 'node:assert'

describe('TagBotFactory', async () => {
  it('can import TagBotFactory', async () => {
    const { TagBotFactory } = await import('../lib/tagbotfactory.js')
    assert.ok(TagBotFactory)
    assert.strictEqual(typeof TagBotFactory, 'function')
  })

  it('opts in to public activity delivery', async () => {
    const { TagBotFactory } = await import('../lib/tagbotfactory.js')
    const factory = new TagBotFactory()
    assert.strictEqual(factory.handlesPublic, true)
  })

  it('uses the normalized username for the bot and its context', async () => {
    const { TagBotFactory } = await import('../lib/tagbotfactory.js')
    const factory = new TagBotFactory()
    await factory.initialize({
      async duplicate (botId) {
        return { botId }
      }
    })

    const bot = await factory.create('SocialWeb')

    assert.strictEqual(bot.username, 'socialweb')
    assert.strictEqual(bot._context.botId, 'socialweb')
  })
})
