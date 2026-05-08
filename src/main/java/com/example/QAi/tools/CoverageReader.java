package com.example.QAi.tools;
import javax.xml.parsers.DocumentBuilderFactory;
import org.w3c.dom.*;

import java.io.File;

public class CoverageReader {

    public static double getCoverage() {
        try {
            File file = new File("target/site/jacoco/jacoco.xml");

            Document doc = DocumentBuilderFactory.newInstance()
                    .newDocumentBuilder()
                    .parse(file);

            NodeList counters = doc.getElementsByTagName("counter");

            for (int i = 0; i < counters.getLength(); i++) {
                Element el = (Element) counters.item(i);

                if ("LINE".equals(el.getAttribute("type"))) {

                    int missed = Integer.parseInt(el.getAttribute("missed"));
                    int covered = Integer.parseInt(el.getAttribute("covered"));

                    return (double) covered / (covered + missed);
                }
            }

        } catch (Exception e) {
            e.printStackTrace();
        }

        return 0;
    }
}