require 'sinatra'
require 'sinatra/cross_origin'
require 'json'

configure do
  enable :cross_origin
end

# In-memory storage for demo purposes
$documents = {}

get '/' do
  "Markdown API Server is Running!"
end

post '/api/document' do
  content_type :json
  data = JSON.parse(request.body.read)
  id = SecureRandom.uuid
  $documents[id] = {
    'id' => id,
    'title' => data['title'],
    'content' => data['content'],
    'created_at' => Time.now
  }
  { success: true, id: id }.to_json
end

get '/api/document/:id' do
  content_type :json
  document = $documents[params[:id]]
  if document
    document.to_json
  else
    status 404
    { error: 'Document not found' }.to_json
  end
end

get '/api/documents' do
  content_type :json
  $documents.values.to_json
end