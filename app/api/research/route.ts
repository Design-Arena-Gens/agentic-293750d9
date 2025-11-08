import { NextResponse } from 'next/server'
import Anthropic from '@anthropic-ai/sdk'

const anthropic = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY || ''
})

interface Lead {
  brandName: string
  industry: string
  location: string
  website?: string
  instagram?: string
  description: string
  whyGoodFit: string
  estimatedBudget: string
  contactStrategy: string
}

export async function POST(request: Request) {
  try {
    const { industry, location, count } = await request.json()

    const prompt = `You are an expert lead researcher for Nodi Verse, a premium AI-powered creative animation studio.

NODI VERSE PROFILE:
- Specializes in AI-powered creative production (animated ads, brand identity videos, cinematic storytelling)
- Style: Minimal, premium, futuristic
- Color Palette: White, Red, Black
- Target: Modern brands that appreciate design, storytelling, and visual excellence

RESEARCH TASK:
Find ${count} premium brands in the ${industry} industry located in ${location} that would be ideal clients for Nodi Verse.

CRITERIA FOR IDEAL LEADS:
- Small to mid-size premium brands or startups
- Strong visual presence on Instagram or website
- Regular posting schedule with good engagement
- Appreciation for design and storytelling
- Budget for creative services ($5K-$50K+ projects)
- Modern, forward-thinking brand identity

For each lead, provide:
1. Brand Name
2. Industry category
3. Location (city/country)
4. Website URL (if known)
5. Instagram handle (if known)
6. Brief description (2-3 sentences)
7. Why they're a good fit for Nodi Verse (specific reasons)
8. Estimated budget range
9. Recommended contact strategy

Format your response as a JSON array of lead objects. Be specific and realistic with actual or plausible brand examples.`

    const message = await anthropic.messages.create({
      model: 'claude-sonnet-4-20250514',
      max_tokens: 4000,
      messages: [
        {
          role: 'user',
          content: prompt
        }
      ]
    })

    const responseText = message.content[0].type === 'text' ? message.content[0].text : ''

    // Extract JSON from response
    let leads: Lead[] = []
    try {
      const jsonMatch = responseText.match(/\[[\s\S]*\]/)
      if (jsonMatch) {
        leads = JSON.parse(jsonMatch[0])
      } else {
        // Fallback: generate sample leads
        leads = generateSampleLeads(industry, location, count)
      }
    } catch (parseError) {
      console.error('JSON parse error:', parseError)
      leads = generateSampleLeads(industry, location, count)
    }

    return NextResponse.json({ leads })
  } catch (error) {
    console.error('Research error:', error)
    return NextResponse.json(
      { error: 'Failed to research leads' },
      { status: 500 }
    )
  }
}

function generateSampleLeads(industry: string, location: string, count: number): Lead[] {
  const sampleLeads: Record<string, Lead[]> = {
    Fashion: [
      {
        brandName: 'Atelier Luxe',
        industry: 'Fashion',
        location: location,
        website: 'https://atelierluxe.example.com',
        instagram: 'https://instagram.com/atelierluxe',
        description: 'Premium sustainable fashion brand focusing on minimalist aesthetics and ethical production. Known for their clean visual identity and storytelling approach.',
        whyGoodFit: 'Strong visual brand identity, regular Instagram content, appreciation for minimal aesthetics that aligns with Nodi Verse style. Their focus on storytelling makes them ideal for cinematic brand videos.',
        estimatedBudget: '$15K - $30K per project',
        contactStrategy: 'DM on Instagram with portfolio of similar fashion brand animations. Follow up with email to their creative director highlighting how animation can enhance their sustainability storytelling.'
      },
      {
        brandName: 'Urban Thread Co',
        industry: 'Fashion',
        location: location,
        website: 'https://urbanthreadco.example.com',
        instagram: 'https://instagram.com/urbanthreadco',
        description: 'Contemporary streetwear brand merging tech and fashion. Strong Gen-Z following with emphasis on digital-first marketing.',
        whyGoodFit: 'Tech-forward brand that embraces innovation. Active social media presence with 200K+ followers. They already use motion graphics but could benefit from AI-enhanced storytelling.',
        estimatedBudget: '$20K - $40K per campaign',
        contactStrategy: 'Reach out via email with case study of how AI animation can create viral social content. Propose a small pilot project for their next collection launch.'
      }
    ],
    Tech: [
      {
        brandName: 'Quantum Labs',
        industry: 'Tech',
        location: location,
        website: 'https://quantumlabs.example.com',
        instagram: 'https://instagram.com/quantumlabs',
        description: 'B2B SaaS startup building AI-powered analytics tools. Series A funded, focusing on enterprise clients. Strong emphasis on sleek product design.',
        whyGoodFit: 'Tech-native brand that understands AI value. Need to explain complex products simply - perfect for animated explainer content. Premium positioning aligns with Nodi Verse aesthetic.',
        estimatedBudget: '$25K - $50K per project',
        contactStrategy: 'LinkedIn outreach to CMO/Head of Marketing. Pitch animated product demos and explainer videos that can increase conversion rates. Reference similar tech clients in portfolio.'
      },
      {
        brandName: 'NexGen Studio',
        industry: 'Tech',
        location: location,
        website: 'https://nexgenstudio.example.com',
        instagram: 'https://instagram.com/nexgenstudio',
        description: 'Design tool startup for creators. Modern interface, vibrant community. Recently launched v2.0 and expanding marketing efforts.',
        whyGoodFit: 'Creator-focused brand that values design excellence. Active community engagement. Looking to scale content production - ideal timing for animation partnership.',
        estimatedBudget: '$15K - $35K per project',
        contactStrategy: 'Engage with their content first, then DM showcasing how animations could highlight their new features. Offer to create a short showcase video at reduced rate to start relationship.'
      }
    ],
    'F&B': [
      {
        brandName: 'Elevation Coffee',
        industry: 'F&B',
        location: location,
        website: 'https://elevationcoffee.example.com',
        instagram: 'https://instagram.com/elevationcoffee',
        description: 'Premium specialty coffee roaster with minimalist branding. Direct-to-consumer model with emphasis on origin storytelling and sustainability.',
        whyGoodFit: 'Premium positioning with strong visual identity. Tell compelling origin stories - perfect for cinematic brand films. Growing DTC channel needs engaging content.',
        estimatedBudget: '$10K - $25K per project',
        contactStrategy: 'Instagram DM or email to founder/marketing lead. Pitch animated stories about coffee origins, roasting process. Show how animation can differentiate in crowded market.'
      }
    ],
    Lifestyle: [
      {
        brandName: 'Minimalist Living Co',
        industry: 'Lifestyle',
        location: location,
        website: 'https://minimalistliving.example.com',
        instagram: 'https://instagram.com/minimalistlivingco',
        description: 'Premium home goods and lifestyle brand. Focus on intentional living, clean design, and mindful consumption. Strong editorial content strategy.',
        whyGoodFit: 'Perfect aesthetic alignment - minimalist, premium, design-focused. Content-driven brand that values storytelling. Regular launches need promotional content.',
        estimatedBudget: '$12K - $28K per project',
        contactStrategy: 'Email creative director with mood board showing potential animations for their products. Emphasize how motion can bring their minimalist aesthetic to life digitally.'
      }
    ],
    Beauty: [
      {
        brandName: 'Lumina Beauty',
        industry: 'Beauty',
        location: location,
        website: 'https://luminabeauty.example.com',
        instagram: 'https://instagram.com/luminabeauty',
        description: 'Clean beauty brand with science-backed formulations. Modern packaging design, strong Instagram presence with 150K+ followers.',
        whyGoodFit: 'Visual-first brand with premium positioning. Regular product launches need engaging content. Their science-based approach pairs well with sleek explainer animations.',
        estimatedBudget: '$15K - $35K per project',
        contactStrategy: 'Instagram DM followed by email to marketing team. Pitch animated ingredient stories and product reveals. Show examples of beauty brand work in portfolio.'
      }
    ],
    Entertainment: [
      {
        brandName: 'Echo Studios',
        industry: 'Entertainment',
        location: location,
        website: 'https://echostudios.example.com',
        instagram: 'https://instagram.com/echostudios',
        description: 'Independent music label and creative agency. Focus on emerging artists and innovative visual content. Known for bold, creative campaigns.',
        whyGoodFit: 'Entertainment industry leader that values creativity and innovation. Regular need for music videos, artist announcements, and promotional content. Open to experimental approaches.',
        estimatedBudget: '$20K - $45K per project',
        contactStrategy: 'Email or DM to creative director with showreel. Highlight AI-powered animation capabilities for music videos. Propose collaboration on upcoming artist launch.'
      }
    ]
  }

  const industryLeads = sampleLeads[industry] || sampleLeads.Fashion
  const leads = []

  for (let i = 0; i < count; i++) {
    const baseLead = industryLeads[i % industryLeads.length]
    leads.push({
      ...baseLead,
      brandName: `${baseLead.brandName} ${i > 1 ? i : ''}`.trim(),
      location: location
    })
  }

  return leads
}
