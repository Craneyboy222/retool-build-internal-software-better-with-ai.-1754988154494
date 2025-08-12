/* JavaScript */

document.addEventListener('DOMContentLoaded', function() {
  console.log('Enterprise application loaded');

  // Error handling
  window.onerror = function(message, source, lineno, colno, error) {
    console.error('Error occurred: ', { message, source, lineno, colno, error });
    // Log errors to a server-side logging service
  };

  // Sample function for API call
  async function fetchData(endpoint) {
    try {
      const response = await axios.get(endpoint);
      return response.data;
    } catch (error) {
      console.error('API call failed: ', error);
    }
  }

  // Example usage
  fetchData('/api/users').then(data => {
    console.log('User data: ', data);
  });
});