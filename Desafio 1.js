function myFunction() {

const threads = GmailApp.search('from:dlessa973@gmail.com subject:"	Automaçao mensagens"');

if (threads.length > 0) {
  const threadId = threads[0].getId();
  const thread = GmailApp.getThreadById(threadId);
  const mensagens = thread.getMessages();
  const message = mensagens[mensagens.length - 1];
  message.forward('rmarceloschots@gmail.com', {
    cc: 'dlessa973@gmail.com',
    bcc: 'daniellessa96@gmail.com',
  });
  message.reply('Mensagem recebida e já está sendo tratada.');
  thread.moveToArchive();
}};