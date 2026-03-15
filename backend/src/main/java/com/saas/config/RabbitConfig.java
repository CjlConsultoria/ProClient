package com.saas.config;

import org.springframework.amqp.core.*;
import org.springframework.amqp.rabbit.connection.ConnectionFactory;
import org.springframework.amqp.rabbit.core.RabbitTemplate;
import org.springframework.amqp.support.converter.Jackson2JsonMessageConverter;
import org.springframework.amqp.support.converter.MessageConverter;
import org.springframework.boot.autoconfigure.condition.ConditionalOnBean;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

@Configuration
@ConditionalOnBean(ConnectionFactory.class)
public class RabbitConfig {

    public static final String EXCHANGE = "saas.exchange";
    public static final String WHATSAPP_QUEUE = "saas.whatsapp";
    public static final String EMAIL_QUEUE = "saas.email";
    public static final String NOTIFICATION_QUEUE = "saas.notification";
    public static final String AUTOMATION_QUEUE = "saas.automation";

    @Bean
    public TopicExchange exchange() {
        return new TopicExchange(EXCHANGE);
    }

    @Bean
    public Queue whatsappQueue() {
        return QueueBuilder.durable(WHATSAPP_QUEUE).build();
    }

    @Bean
    public Queue emailQueue() {
        return QueueBuilder.durable(EMAIL_QUEUE).build();
    }

    @Bean
    public Queue notificationQueue() {
        return QueueBuilder.durable(NOTIFICATION_QUEUE).build();
    }

    @Bean
    public Queue automationQueue() {
        return QueueBuilder.durable(AUTOMATION_QUEUE).build();
    }

    @Bean
    public Binding whatsappBinding(Queue whatsappQueue, TopicExchange exchange) {
        return BindingBuilder.bind(whatsappQueue).to(exchange).with("message.whatsapp.#");
    }

    @Bean
    public Binding emailBinding(Queue emailQueue, TopicExchange exchange) {
        return BindingBuilder.bind(emailQueue).to(exchange).with("message.email.#");
    }

    @Bean
    public Binding notificationBinding(Queue notificationQueue, TopicExchange exchange) {
        return BindingBuilder.bind(notificationQueue).to(exchange).with("notification.#");
    }

    @Bean
    public Binding automationBinding(Queue automationQueue, TopicExchange exchange) {
        return BindingBuilder.bind(automationQueue).to(exchange).with("automation.#");
    }

    @Bean
    public MessageConverter messageConverter() {
        return new Jackson2JsonMessageConverter();
    }

    @Bean
    public RabbitTemplate rabbitTemplate(ConnectionFactory connectionFactory, MessageConverter messageConverter) {
        RabbitTemplate template = new RabbitTemplate(connectionFactory);
        template.setMessageConverter(messageConverter);
        return template;
    }
}
