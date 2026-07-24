#include <string>

namespace log_line {
  std::string message(std::string msg) {
    std::string::size_type n = msg.find("]: ");
    return msg.substr(n+3);
  }

  std::string log_level(std::string msg) {
    std::string::size_type n1 = msg.find("[");
    std::string::size_type n2 = msg.find("]");
    return msg.substr(n1 + 1, n2-1);
  }

  std::string reformat(std::string msg) {
    return message(msg) + " (" + log_level(msg) + ")";
  }
} // namespace  
