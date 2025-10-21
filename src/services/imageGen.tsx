export const imageGen = async (prompt: string) => {
     try {
          const response = await fetch('/api/generate-image', {
               method: 'POST',
               headers: {
                    'Content-Type': 'application/json',
               },
               body: JSON.stringify({ prompt }),
          });

          if (!response.ok) {
               const errorData = await response.json();
               throw new Error(errorData.error || 'Failed to generate image');
          }

          const result = await response.json();
          console.log('Result:', result.data);
          return result.data;
     } catch (error) {
          console.error('Error generating image:', error);
          throw error;
     }
};