export function analyzeFood(foodName) {


  const foods = {


    "banana": {
      calories: 100,
      protein: 1,
      carbs: 27,
      fat: 0
    },


    "arroz": {
      calories: 200,
      protein: 4,
      carbs: 45,
      fat: 1
    },


    "frango": {
      calories: 300,
      protein: 40,
      carbs: 0,
      fat: 10
    },


    "maçã": {
      calories: 80,
      protein: 0,
      carbs: 21,
      fat: 0
    },


    "ovo": {
      calories: 70,
      protein: 6,
      carbs: 1,
      fat: 5
    },


    "carne": {
      calories: 250,
      protein: 26,
      carbs: 0,
      fat: 17
    },


    "peixe": {
      calories: 180,
      protein: 35,
      carbs: 0,
      fat: 5
    },


    "batata": {
      calories: 160,
      protein: 4,
      carbs: 37,
      fat: 0
    },


    "leite": {
      calories: 120,
      protein: 8,
      carbs: 12,
      fat: 5
    },


    "pão": {
      calories: 130,
      protein: 4,
      carbs: 25,
      fat: 1
    },


    "massa": {
      calories: 220,
      protein: 8,
      carbs: 43,
      fat: 1
    }


  }



  const text = foodName.toLowerCase()



  const result = {

    calories: 0,
    protein: 0,
    carbs: 0,
    fat: 0

  }



  Object.keys(foods).forEach((food) => {


    if (text.includes(food)) {


      result.calories += foods[food].calories

      result.protein += foods[food].protein

      result.carbs += foods[food].carbs

      result.fat += foods[food].fat


    }


  })



  return result


}