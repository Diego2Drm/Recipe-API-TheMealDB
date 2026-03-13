import type { Meal } from "../interfaces/Meal";

export function normalizeMeal(apiMeal: any): Meal {
  const ingredients: string[] = [];
  const measures: string[] = [];

  for (let i = 1; i <= 20; i++) {
    const ing = apiMeal[`strIngredient${i}`];
    const mea = apiMeal[`strMeasure${i}`];
    if (ing && ing.trim() !== "") {
      ingredients.push(ing);
      measures.push(mea || "");
    }
  }

  return {
    idMeal: apiMeal.idMeal,
    strMeal: apiMeal.strMeal,
    strCategory: apiMeal.strCategory,
    strArea: apiMeal.strArea,
    strInstructions: apiMeal.strInstructions,
    strMealThumb: apiMeal.strMealThumb,
    strTags: apiMeal.strTags,
    strYoutube: apiMeal.strYoutube,
    strSource: apiMeal.strSource,
    strImageSource: apiMeal.strImageSource,
    strCreativeCommonsConfirmed: apiMeal.strCreativeCommonsConfirmed,
    dateModified: apiMeal.dateModified,
    ingredients,
    measures,
  };
}