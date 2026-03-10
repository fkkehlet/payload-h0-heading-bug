import type { CollectionConfig } from 'payload'
import {
  FixedToolbarFeature,
  HeadingFeature,
  lexicalEditor,
} from '@payloadcms/richtext-lexical'

export const Pages: CollectionConfig = {
  slug: 'pages',
  access: {
    read: () => true,
  },
  fields: [
    {
      name: 'title',
      type: 'text',
      required: true,
    },
    {
      name: 'content',
      type: 'richText',
      editor: lexicalEditor({
        features: ({ rootFeatures }) => {
          return [
            ...rootFeatures,
            // Bug: empty array registers heading node type but with no valid sizes,
            // causing paragraphs to convert to invalid h0 heading nodes
            HeadingFeature({ enabledHeadingSizes: [] }),
            FixedToolbarFeature(),
          ]
        },
      }),
    },
  ],
}
