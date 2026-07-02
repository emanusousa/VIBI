package com.vibi.api.chat;

import com.vibi.api.taste.TasteService;
import org.springframework.stereotype.Service;

import java.util.Locale;

@Service
public class ChatService {
    private final TasteService tasteService;

    public ChatService(TasteService tasteService) {
        this.tasteService = tasteService;
    }

    public ChatResponse reply(ChatRequest request) {
        double temperature = switch (request.mode()) {
            case DIRECT -> 0.3;
            case BALANCED -> 0.7;
            case CREATIVE -> 1.1;
        };

        String context = tasteService.buildTasteSummary();
        String answerTemplate = """
                Eu sou o VIBI. Ainda estou no modo inicial, entao esta resposta e simulada.

                Pelo seu perfil atual, eu usaria estes gostos como contexto:
                %s
                Sua pergunta foi: "%s"

                Proximo passo do projeto: trocar esta simulacao por uma chamada real para a OpenAI API, usando temperatura %.1f.
                """;
        String answer = String.format(Locale.US, answerTemplate, context, request.message().trim(), temperature);

        return new ChatResponse(answer, request.mode().name(), temperature, context);
    }
}
