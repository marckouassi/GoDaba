// Photographies temporaires hébergées par Unsplash. À remplacer par les visuels Go Daba finaux.
const photo = (id, width = 1200) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${width}&q=85`

export const heroFoodPhoto = photo('photo-1546069901-ba9599a7e63c', 1600)

export const categoryPhotos = {
  ivoirienne: photo('photo-1547592180-85f173990554'),
  'fast-food': photo('photo-1568901346375-23c9450c58cd'),
  grillades: photo('photo-1544025162-d76694265947'),
  pizzas: photo('photo-1513104890138-7c749659a591'),
  africaine: photo('photo-1512621776951-a57141f2eefd'),
  desserts: photo('photo-1488477181946-6428a0291777'),
}
