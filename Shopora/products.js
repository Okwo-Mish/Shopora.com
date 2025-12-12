export function getProduct(productId){
  let matchingProduct;

    products.forEach((product)=>{
      if (product.id===productId){
        matchingProduct=product;
      }
    });
    return matchingProduct;
}

export const products = [
  {
    id:'i1',
    image: 'public/images/watch1.png',
    name: 'Brown Retro wristwatch',
    priceCents: 7200
    
  }, 

  {
    id:'i2',
    image: 'public/images/tshirt_(1).png',
    name: 'Men T-shirts',
    priceCents: 2000
  },

  {
    id:'i3',
    image: 'public/images/womencoat.png',
    name: 'Women Suit Coat',
    priceCents: 5690
  },
  {
    id:'i4',
    image: 'public/images/pant1.png',
    name: 'Women Underwear',
    priceCents: 990
  },
  {
    id:'i5',
    image: 'public/images/womencoat_(2).png',
    name: 'Fancy Jacket',
    priceCents: 3200
  },
  {
    id:'i6',
    image: 'public/images/tshirt8.jpeg',
    name: 't-shirt8',
    priceCents: 4050
  },
  {
    id:'i7',
    image: 'public/images/head_warmer.jpeg',
    name: 'Snow Jacket',
    priceCents: 450
  }
];