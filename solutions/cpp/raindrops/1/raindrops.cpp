#include "raindrops.h"

namespace raindrops {
  std::string convert(int num) {
    std::string rain = "";
    if (num % 3 == 0) {
      rain += "Pling";
    }
    if (num % 5 == 0) {
      rain += "Plang";
    }
    if (num % 7 == 0) {
      rain += "Plong";
    }
    if (num % 3 != 0 && num % 5 != 0 && num % 7 != 0){
      return std::to_string(num);
    }
    return rain;
  }
}       

