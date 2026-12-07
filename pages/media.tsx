import React from 'react'

import { Layout } from "@components/Layout"
import { MetaHead } from "@components/MetaHead"
import { ContentContainer } from '@components/ContentContainer'
import { MediaCard } from '@components/MediaCard'

import {Config} from 'config'
import { LogoRenderer } from '@components/LogoRenderer'
import { fetchMediaEntries, MediaEntry } from '../utils/fetchNotionDatabase'

interface MediaProps {
  logos: any;
  mediaEntries: MediaEntry[];
}

export default function Media({ logos, mediaEntries }: MediaProps) {
  return (
    <>
      <MetaHead />
      <Layout>
        <ContentContainer>
          <h1>Press kit</h1>
          <LogoRenderer logos={logos} />
        </ContentContainer>

        <ContentContainer>
          <h1>Media Coverage</h1>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-6">
            {mediaEntries.map((entry) => (
              <MediaCard key={entry.id} entry={entry} />
            ))}
          </div>
        </ContentContainer>
      </Layout>
    </>
  )
}

export async function getStaticProps () {
  const logos = Config.media.logos
  const mediaEntries = await fetchMediaEntries()

  return {
    props: {
      logos,
      mediaEntries
    }
  }
}