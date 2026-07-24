class Acronym {

    static String abbreviate(String phrase) {
        StringBuilder initials = new StringBuilder();

        for(String s : phrase.split("[-_\\.\\s]")) {
            if(!s.isEmpty())
                initials.append(s.charAt(0));
        }
        String acronym = initials.toString().toUpperCase()
        return acronym
    }

}