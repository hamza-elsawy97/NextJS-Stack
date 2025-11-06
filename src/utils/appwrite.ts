import { Client, Databases } from 'appwrite'

export const client = new Client()
  .setEndpoint('https://cloud.appwrite.io/v1')
  .setProject('690b590b002866b00ba8')

export const databases = new Databases(client)