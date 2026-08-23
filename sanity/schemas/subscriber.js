export default {
  name: 'subscriber',
  title: 'Prijave (email)',
  type: 'document',
  fields: [
    {
      name: 'email',
      title: 'Email',
      type: 'string',
      validation: Rule => Rule.required()
    },
    {
      name: 'source',
      title: 'Izvor prijave',
      type: 'string',
      options: {
        list: [
          { title: 'Vodič za trkače', value: 'vodic-za-trkace' },
          { title: 'Newsletter', value: 'newsletter' }
        ]
      }
    },
    {
      name: 'createdAt',
      title: 'Datum prijave',
      type: 'datetime'
    }
  ],
  orderings: [
    {
      title: 'Najnovije prvo',
      name: 'createdAtDesc',
      by: [{ field: 'createdAt', direction: 'desc' }]
    }
  ],
  preview: {
    select: {
      title: 'email',
      subtitle: 'source'
    }
  }
}
