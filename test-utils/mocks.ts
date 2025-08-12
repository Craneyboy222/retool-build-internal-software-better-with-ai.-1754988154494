export const mockApiResponse = (endpoint, response) => {
  return {
    post: () => ({
      url: endpoint,
      response: async () => response
    })
  };
};