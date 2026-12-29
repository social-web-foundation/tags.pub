import {
  RelayServerBot,
  RelayClientBot,
  FollowBackBot
} from '@evanp/activitypub-bot'
import { TagBotFactory } from './tagbotfactory.js'

const RELAY_BOT = '_____relay_____'
const RELAY_CLIENT_BOT = '_relayclient'
const FOLLOWBACK_BOT = '_followback'
const FOLLOWBACK_BOT_DESCRIPTION = `
<p>
  Follow me and I will follow you back!
</p>
<p>
  Your public posts containing hashtags will then be boosted through <a href="https://tags.pub/">tags.pub</a>. This is the primary way for individuals to <a href="https://tags.pub/#optin">opt in</a> to sharing their content on tags.pub.
</p>
<p>
  Only public posts are shared; quiet public, followers-only and private messages are not shared.
</p>
<p>
  Unfollow me, and the boosts will stop.
</p>
<p>
  Read <a href="https://tags.pub/#faq">the tags.pub FAQ</a> for more information on why tags.pub is necessary, how it helps make the Fediverse more decentralized, and how to turn off share notifications in Mastodon.
</p>
<p>
  tags.pub is a service of <a href="https://socialwebfoundation.org">The Social Web Foundation</a>. <a href="https://tags.pub/#contact">Contact us</a> for feedback and questions.
</p>
`

const relays = process.env.RELAYS ? process.env.RELAYS.split(',') : []

const unsubs = process.env.FORCE_UNSUBSCRIBE
  ? process.env.FORCE_UNSUBSCRIBE.split(',')
  : []

const hashtagBlocklist = process.env.HASHTAG_BLOCKLIST
  ? process.env.HASHTAG_BLOCKLIST.split(',')
  : []

const bots = {
  [RELAY_CLIENT_BOT]: new RelayClientBot(RELAY_CLIENT_BOT, {
    relay: relays,
    forceUnsubscribe: unsubs
  }),
  [RELAY_BOT]: new RelayServerBot(RELAY_BOT),
  [FOLLOWBACK_BOT]: new FollowBackBot(FOLLOWBACK_BOT, {
    description: FOLLOWBACK_BOT_DESCRIPTION,
    icon: new URL('../web/followback.png', import.meta.url)
  }),
  '*': new TagBotFactory({ announceAllowList: relays, hashtagBlocklist })
}

export default bots
