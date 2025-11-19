import { onDocumentCreated } from 'firebase-functions/v2/firestore'

export const testDocCreate = onDocumentCreated(
    {
        document: 'testDoc/{docId}',
        timeoutSeconds: 3600,
    },
    async (event) => {
        console.log(event.data())
    }
)